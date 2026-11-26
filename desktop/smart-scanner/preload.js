"use strict";

const { contextBridge, ipcRenderer } = require("electron");

contextBridge.exposeInMainWorld("api", {
  // التحكم بالنافذة
  minimizeApp: () => ipcRenderer.send("window-minimize"),
  maximizeApp: () => ipcRenderer.send("window-maximize"),
  closeApp: () => ipcRenderer.send("window-close"),

  // الأرشيف الداخلي
  getArchiveList: () => ipcRenderer.invoke("archive-list"),
  saveToArchive: (payload) => ipcRenderer.invoke("archive-save", payload),
  readArchivePdf: (pdfPath) => ipcRenderer.invoke("archive-read-pdf", pdfPath),
  deleteArchiveItem: (docId) => ipcRenderer.invoke("archive-delete", docId),

  // السكانر واكتشاف الزوايا
  getScanners: () => ipcRenderer.invoke("get-scanners"),
  scanDocument: (options) => ipcRenderer.invoke("scan-document", options),
  detectCorners: (dataUrl) => ipcRenderer.invoke("detect-corners", dataUrl),

  // المسودات (.ssp)
  saveProjectFile: (data, defaultName, existingPath) => ipcRenderer.invoke("save-file-dialog", data, defaultName, existingPath),
  openProjectFile: () => ipcRenderer.invoke("open-file-dialog"),
  trashProjectFile: (filePath) => ipcRenderer.invoke("trash-project-file", filePath),

  // البريد الإلكتروني والجهات
  getMailConfig: () => ipcRenderer.invoke("mail-get-config"),
  saveMailConfig: (cfg) => ipcRenderer.invoke("mail-save-config", cfg),
  getRecipients: () => ipcRenderer.invoke("mail-get-recipients"),
  saveRecipients: (list) => ipcRenderer.invoke("mail-save-recipients", list),
  sendDirectEmail: (payload) => ipcRenderer.invoke("send-email-direct", payload),
});