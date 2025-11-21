export const getFileName = (response) => {
    let filename = "";
    let disposition = response.headers.get('Content-Disposition');

    if (disposition && disposition.indexOf('attachment') !== -1) {
        let filenameRegex = /filename[^;=\n]*=((['"]).*?\2|[^;\n]*)/;
        let matches = filenameRegex.exec(disposition);

        if (matches != null && matches[1])
            filename = matches[1].replace(/['"]/g, '');
    }

    return filename;
}

export const downloadFile = (response, fileName?) => {
    const blob = new Blob([response.body], { type: 'application/xlsx' });

    var downloadURL = window.URL.createObjectURL(response.body);
    var link = document.createElement('a');
    link.href = downloadURL;
    link.download = fileName ? fileName : getFileName(response);
    link.click();
}
