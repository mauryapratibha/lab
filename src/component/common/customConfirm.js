export const customConfirm = (message) => {
  return new Promise((resolve) => {
    const div = document.createElement("div");
    document.body.appendChild(div);

    const handleClose = (result) => {
      resolve(result);
      setTimeout(() => {
        div.remove();
      }, 200);
    };

    div.innerHTML = `
      <div style="
        position:fixed;
        inset:0;
        background:rgba(0,0,0,0.4);
        display:flex;
        align-items:center;
        justify-content:center;
        z-index:9999;
      ">
        <div style="
          background:white;
          padding:20px;
          border-radius:16px;
          width:300px;
          text-align:center;
          font-family:sans-serif;
        ">
          <h3 style="margin-bottom:10px;">Replace Cart?</h3>
          <p style="font-size:14px;color:#555;margin-bottom:20px;">
            ${message}
          </p>

          <div style="display:flex;gap:10px;">
            <button id="cancelBtn" style="
              flex:1;
              padding:8px;
              border-radius:8px;
              border:1px solid #ccc;
              background:#fff;
              cursor:pointer;
            ">Cancel</button>

            <button id="okBtn" style="
              flex:1;
              padding:8px;
              border-radius:8px;
              background:#ef4444;
              color:white;
              border:none;
              cursor:pointer;
            ">Yes</button>
          </div>
        </div>
      </div>
    `;

    div.querySelector("#cancelBtn").onclick = () => handleClose(false);
    div.querySelector("#okBtn").onclick = () => handleClose(true);
  });
};