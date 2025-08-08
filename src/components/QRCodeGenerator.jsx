// import React, { useState } from "react";

// const QRCodeGenerator = () => {
//   const [text, setText] = useState("");

//   // Generate QR URL using api.qrserver.com
//   const qrURL = text
//     ? `https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${encodeURIComponent(text)}`
//     : "";

//   return (
//     <div style={styles.container}>
//       <h2 style={styles.title}>🔳 QR Code Generator</h2>

//       <input
//         type="text"
//         placeholder="Enter text or URL"
//         value={text}
//         onChange={(e) => setText(e.target.value)}
//         style={styles.input}
//       />

//       {text && (
//         <div style={styles.qrBox}>
//           <img src={qrURL} alt="QR Code" />
//         </div>
//       )}
//     </div>
//   );
// };

// const styles = {
//   container: {
//     padding: "2rem",
//     fontFamily: "sans-serif",
//     textAlign: "center",
//     maxWidth: "400px",
//     margin: "auto",
//   },
//   title: {
//     fontSize: "1.6rem",
//     marginBottom: "1rem",
//   },
//   input: {
//     padding: "10px",
//     width: "100%",
//     fontSize: "1rem",
//     marginBottom: "1rem",
//     border: "1px solid #ccc",
//     borderRadius: "5px",
//   },
//   qrBox: {
//     marginTop: "1rem",
//   },
// };

// export default QRCodeGenerator;





import React, { useState } from "react";

const QRCodeGenerator = () => {
  const [text, setText] = useState("");
  const [foreground, setForeground] = useState("000000");
  const [background, setBackground] = useState("ffffff");
  const [size, setSize] = useState("150");

  const qrURL = text
    ? `https://api.qrserver.com/v1/create-qr-code/?size=${size}x${size}&data=${encodeURIComponent(
        text
      )}&color=${foreground}&bgcolor=${background}`
    : "";

  // const downloadQR = () => {
  //   const link = document.createElement("a");
  //   link.href = qrURL;
  //   link.download = "qr-code.png";
  //   document.body.appendChild(link);
  //   link.click();
  //   document.body.removeChild(link);
  // };

  
const downloadQR = () => {
  const img = new Image();
  img.crossOrigin = "anonymous"; // Needed to avoid CORS issues
  img.src = qrURL;

  img.onload = () => {
    const canvas = document.createElement("canvas");
    canvas.width = img.width;
    canvas.height = img.height;

    const ctx = canvas.getContext("2d");
    ctx.drawImage(img, 0, 0);

    const dataURL = canvas.toDataURL("image/png");

    const link = document.createElement("a");
    link.href = dataURL;
    link.download = "qr-code.png";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  img.onerror = () => {
    alert("Failed to load QR image for download. Try again.");
  };
};

  return (
    <div style={styles.container} className="d-flex flex-column align-items-center justify-content-center min-vh-100 ">
      <h2 style={styles.title}>🔳 QR Code Generator</h2>

      <input
        type="text"
        placeholder="Enter text or URL"
        value={text}
        onChange={(e) => setText(e.target.value)}
        style={styles.input}
      />

      <div style={styles.row}>
        <label>Foreground: </label>
        <input
          type="color"
          value={`#${foreground}`}
          onChange={(e) => setForeground(e.target.value.substring(1))}
        />
      </div>

      <div style={styles.row}>
        <label>Background: </label>
        <input
          type="color"
          value={`#${background}`}
          onChange={(e) => setBackground(e.target.value.substring(1))}
        />
      </div>

      <div style={styles.row}>
        <label>Size (px): </label>
        <input
          type="number"
          min="100"
          max="500"
          value={size}
          onChange={(e) => setSize(e.target.value)}
          style={{ width: "60px", marginLeft: "10px" }}
        />
      </div>

      {text && (
        <>
          <div style={styles.qrBox}>
            <img src={qrURL} alt="QR Code" />
          </div>
          <button onClick={downloadQR} style={styles.downloadBtn}>
            Download QR Code
          </button>
        </>
      )}
    </div>
  );
};

const styles = {
  container: {
    padding: "2rem",
    fontFamily: "sans-serif",
    textAlign: "center",
    maxWidth: "400px",
    margin: "auto",
  },
  title: {
    fontSize: "1.6rem",
    marginBottom: "1rem",
  },
  input: {
    padding: "10px",
    width: "100%",
    fontSize: "1rem",
    marginBottom: "1rem",
    border: "1px solid #ccc",
    borderRadius: "5px",
  },
  qrBox: {
    marginTop: "1rem",
    marginBottom: "1rem",
  },
  downloadBtn: {
    padding: "10px 20px",
    fontSize: "1rem",
    backgroundColor: "#007bff",
    color: "#fff",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
  },
  row: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "0.8rem",
  },
};

export default QRCodeGenerator;
