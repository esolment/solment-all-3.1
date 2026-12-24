function SystemShutdownRootKernelComand() {
    setTimeout(() => {
        let contentModSub = "startShutdown2239";
        let filenameModeSub = "control9232389.nie"; // no rename this system name
        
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