import studentImage from '../Images/student.jpg'; // ตรวจสอบว่าไฟล์อยู่ใน src/img/

const Home = () => {
  return (
    <div className="text-center" style={{ marginTop: '40px' }}>
      <img
        src={studentImage}
        alt="Student"
        style={{
          width: '200px',
          borderRadius: '50%',
          display: 'block',
          margin: '0 auto 20px',
        }}
      />
           <p><strong>รหัสนักศึกษา:</strong> 67109337</p>
           <p><strong>ชื่อ-สกุล:</strong> นายอนุวัฒน์ สีสันติ</p>
           <p><strong>ชั้นปี/สาขา/คณะ/มหาวิทยาลัย:</strong> ปี 2/วิทยาการคอม/คณะเทคโนโลยีสารสนเทศ/มหาวิทยาลัยศรีปทุม</p>
           <p>สวัสดีครับ ผมเป็นนักศึกษาที่สนใจการเขียนโค้ดและพัฒนาเว็บไซต์</p>
         </div>
       );
     };

     export default Home;