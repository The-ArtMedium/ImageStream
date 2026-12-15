// LocalBeat — the small native shell around the web page in ../src.
// It only does what a web page cannot: write the files you save, and find
// Documents/LocalSuite/LocalBeat (where LocalEdit picks up songs).
#![cfg_attr(not(debug_assertions), windows_subsystem = "windows")]

use tauri::Manager;

/// Save bytes to a file. The bytes come as the raw body; the path in the "path" header.
#[tauri::command]
fn save_bytes(request: tauri::ipc::Request<'_>) -> Result<(), String> {
    let tauri::ipc::InvokeBody::Raw(data) = request.body() else {
        return Err("no data".into());
    };
    let header = request.headers().get("path").ok_or("no path")?;
    let encoded = header.to_str().map_err(|e| e.to_string())?;
    let path = urlencoding::decode(encoded).map_err(|e| e.to_string())?.into_owned();
    if let Some(parent) = std::path::Path::new(&path).parent() {
        std::fs::create_dir_all(parent).map_err(|e| e.to_string())?;
    }
    std::fs::write(&path, data).map_err(|e| e.to_string())
}

/// Documents/LocalSuite/LocalBeat, made if missing.
#[tauri::command]
fn suite_folder(app: tauri::AppHandle) -> Result<String, String> {
    let docs = app.path().document_dir().map_err(|e| e.to_string())?;
    let dir = docs.join("LocalSuite").join("LocalBeat");
    std::fs::create_dir_all(&dir).map_err(|e| e.to_string())?;
    Ok(dir.to_string_lossy().into_owned())
}

fn main() {
    tauri::Builder::default()
        .plugin(tauri_plugin_dialog::init())
        .plugin(tauri_plugin_opener::init())
        .invoke_handler(tauri::generate_handler![save_bytes, suite_folder])
        .run(tauri::generate_context!())
        .expect("error while running LocalBeat");
}
