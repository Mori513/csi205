const AppFooter = () => {
  return (
    <footer
      style={{
        position: "fixed",
        bottom: 0,
        left: 0,
        width: "100%",
        textAlign: "center",
        padding: "1px 0",
        backgroundColor: "#f0f0f0",
        borderTop: "1px solid #ccc",
      }}
    >
      <h4>
        มหาวิทยาลัยศรีปทุม<br />
        คณะเทคโนโลยีสารสนเทศ สาขา วิทยาการคอมพิวเตอร์เเละนวัตกรรมการพัฒนาซอฟเเวร์
      </h4>
      <div>
        ติดต่อเรา:{" "}
        <a href="https://facebook.com" target="_blank" rel="noreferrer">
          Facebook
        </a>{" "}
        |{" "}
        <a href="https://instagram.com" target="_blank" rel="noreferrer">
          Instagram
        </a>
      </div>
    </footer>
  );
};

export default AppFooter;