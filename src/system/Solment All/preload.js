const { contextBridge, ipcRenderer } = require('electron')


// electronAPI system control IPC

// InstallerSAMAIN

contextBridge.exposeInMainWorld('installerSAMAINDEFFileExplorerDownloadAnSystemAppsPartSeventyEight', { // Install Files.App from msixbundle and VClibary, AppRuntime
  setTitle: (title) => ipcRenderer.send('installerSAMAIN-FileExplorerFilesApp', title)
})

// end InstallerSAMAIN

// shutdown.nie

contextBridge.exposeInMainWorld('shutdownSystemCommandAPIRestart', {
  setTitle: (title) => ipcRenderer.send('shutdownCommand-RBT', title)
})

contextBridge.exposeInMainWorld('shutdownSystemCommandAPIShutdown', {
  setTitle: (title) => ipcRenderer.send('shutdownCommand-SHTDWN', title)
})

contextBridge.exposeInMainWorld('shutdownSystemCommandAPISleepMode', {
  setTitle: (title) => ipcRenderer.send('shutdownCommand-SLPMD', title)
});

// end shutdown.nie

// file explorer

contextBridge.exposeInMainWorld('startFileExplorerSolmentAllSBELECTRONAPISYSTEM', {
  setTitle: (title) => ipcRenderer.send('solmentAllFileExplorer-STARTSPACEDRIVE', title)
});

// end file explorer

// end electronAPI system control IPC