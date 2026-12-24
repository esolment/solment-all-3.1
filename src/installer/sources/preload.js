const { contextBridge, ipcRenderer } = require('electron')


// electronAPI system control IPC

// InstallerSAMAIN

contextBridge.exposeInMainWorld('installerSAMAINDEFDisplayResolutionCrashToEconomyEnergyAndFast', {
  setTitle: (title) => ipcRenderer.send('installerSAMAINDEF-DisplayResolutionCrashToEconomyEnergyAndFast', title)
})

contextBridge.exposeInMainWorld('installerSAMAINDEFEnterPASSBBCC', {
  setTitle: (title) => ipcRenderer.send('installerSAMAINDEF-EnterPASSBBCC', title)
})

contextBridge.exposeInMainWorld('installerSAMAINDEFCopyingSolmentAllFilesInstallWim', {
  setTitle: (title) => ipcRenderer.send('installerSAMAINDEF-CopySystemFile', title)
})

contextBridge.exposeInMainWorld('installerSAMAINDEFExtractSolmentAllFileInstallWimPT', {
  setTitle: (title) => ipcRenderer.send('installerSAMAINDEF-ExtractSystemFile', title)
})

contextBridge.exposeInMainWorld('installerSAMAINDEFInstallingFeaturesApplicationsUpdatesSA', {
  setTitle: (title) => ipcRenderer.send('installerSAMAINDEF-InstallFeaturesApplicationsUpdates', title)
})

contextBridge.exposeInMainWorld('installerSAMAINDEFFileExplorerDownloadAnSystemAppsPartSeventyEight', { // Install Files.App from msixbundle and VClibary, AppRuntime
  setTitle: (title) => ipcRenderer.send('installerSAMAINDEF-FileExplorerFilesApp', title)
})

contextBridge.exposeInMainWorld('installerSAMAINDEFAutoRunSASystem', {
  setTitle: (title) => ipcRenderer.send('installerSAMAINDEF-AutoRunSASystem', title)
})

// SA version

contextBridge.exposeInMainWorld('installerSAMAINDEFVersionSAISININSTALLisPro', {
  setTitle: (title) => ipcRenderer.send('installerSAMAINDEF-VersionSAISININSTALLisPro', title)
})

contextBridge.exposeInMainWorld('installerSAMAINDEFVersionSAISININSTALLisHome', {
  setTitle: (title) => ipcRenderer.send('installerSAMAINDEF-VersionSAISININSTALLisHome', title)
})

contextBridge.exposeInMainWorld('installerSAMAINDEFVersionSAISININSTALLisEnterprise', {
  setTitle: (title) => ipcRenderer.send('installerSAMAINDEF-VersionSAISININSTALLisEnterprise', title)
})

contextBridge.exposeInMainWorld('installerSAMAINDEFVersionSAISININSTALLisPresent', {
  setTitle: (title) => ipcRenderer.send('installerSAMAINDEF-VersionSAISININSTALLisPresent', title)
})

contextBridge.exposeInMainWorld('installerSAMAINDEFVersionSAISININSTALLisOlder', {
  setTitle: (title) => ipcRenderer.send('installerSAMAINDEF-VersionSAISININSTALLisOlder', title)
})

contextBridge.exposeInMainWorld('installerSAMAINDEFVersionSAISININSTALLisEducation', {
  setTitle: (title) => ipcRenderer.send('installerSAMAINDEF-VersionSAISININSTALLisEducation', title)
})

// end SA version

// end InstallerSAMAIN

// shutdown.nie

contextBridge.exposeInMainWorld('shutdownSystemCommandAPIReboot', {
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