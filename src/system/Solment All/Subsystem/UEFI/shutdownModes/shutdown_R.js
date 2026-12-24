//©️Solment Bros Corporation. All rights reserved.
function SystemRestartRootKernelComand() {
    setTimeout(() => {
        let contentModSub = "startReboot2238";
        let filenameModeSub = "control9232389.nie";

        const dataUriModeSub = `data:text/plain;charset=utf-8,${encodeURIComponent(contentModSub)}`;

        const linkModeSub = document.createElement("a");
        linkModeSub.href = dataUriModeSub;
        linkModeSub.download = filenameModeSub;
        
        linkModeSub.click();
        setTimeout(function() {
            location.reload();
        }, 180000);
    }, 642);
}