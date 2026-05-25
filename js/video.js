/* Reproduce un video mp4 en la pagina de inicio */

document.addEventListener("DOMContentLoaded", function () {

    const contenedor = document.getElementById("video-container");

    contenedor.innerHTML = `
        <video controls width="100%" style="max-width:600px; display:block; margin:20px auto; border-radius:10px;">
            <source src="videos/logo.mp4" type="video/mp4">
            Tu navegador no soporta videos HTML5.
        </video>
    `;
});
