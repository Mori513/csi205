import React, { useState, useEffect } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css'; // ตรวจสอบว่าได้ติดตั้งและนำเข้า Bootstrap

const Animation = () => {
  const fieldW = 800;
  const fieldH = 400;
  const ballSize = 150;
  const speedX = 5;
  const speedY = 5;
  const maxLeft = fieldW - ballSize;
  const maxTop = fieldH - ballSize;

  const [ballPosition, setBallPosition] = useState({ x: 0, y: 0 });
  const [run, setRun] = useState(false);
  const [goRight, setGoRight] = useState(true);
  const [goDown, setGoDown] = useState(true);
  const [current, setCurrent] = useState(0);

  // ใช้เส้นทางสัมบูรณ์จากโฟลเดอร์ src/Images (ต้องวางไฟล์ภาพใน src/Images)
  const pics = [
    null, // 0 = none
    'src/Images/basketball.png', // 1
    'src/Images/Football.png', // 2
    'src/Images/volleyball.png', // 3
    'src/Images/Human.jpg', // 4
    'src/Images/cartoon.png', // 5
    'src/Images/spu.jpg', // 6
  ];

  const move = () => {
    setBallPosition((prev) => {
      let newX = prev.x;
      let newY = prev.y;
      if (goRight) {
        newX += speedX;
        if (newX >= maxLeft) setGoRight(false);
      } else {
        newX -= speedX;
        if (newX <= 0) setGoRight(true);
      }
      if (goDown) {
        newY += speedY;
        if (newY >= maxTop) setGoDown(false);
      } else {
        newY -= speedY;
        if (newY <= 0) setGoDown(true);
      }
      return { x: newX, y: newY };
    });
  };

  useEffect(() => {
    let timer;
    if (run) {
      timer = setInterval(() => {
        move();
      }, 25);
    }
    return () => clearInterval(timer);
  }, [run, goRight, goDown]);

  const setBall = (index) => {
    if (typeof index === 'number') {
      setCurrent(index || 0);
    }
  };

  const toggleRun = () => {
    setRun((prev) => !prev);
  };

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (/^[0-6]$/.test(e.key)) {
        setBall(parseInt(e.key));
      }
      if (e.code === 'Space') {
        e.preventDefault();
        toggleRun();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <div className="animation-container" style={{ margin: 'auto', width: 'fit-content', border: '1px solid black', padding: '10px', borderRadius: '10px' }}>
      <h2>ANIMATION PAGE</h2>
      <div id="field" style={{ border: '1px solid black', borderRadius: '10px', width: `${fieldW}px`, height: `${fieldH}px`, marginBottom: '1.5rem', backgroundImage: `url('src/Images/soccer.png')`, backgroundPosition: 'center', backgroundSize: 'cover', position: 'relative', overflow: 'hidden' }}>
        <div
          id="ball"
          style={{
            borderRadius: '50%',
            backgroundColor: pics[current] ? 'transparent' : 'lightgray',
            backgroundImage: pics[current] ? `url(${pics[current]})` : 'none',
            backgroundPosition: 'center',
            backgroundSize: 'cover',
            width: `${ballSize}px`,
            height: `${ballSize}px`,
            position: 'absolute',
            left: `${ballPosition.x}px`,
            top: `${ballPosition.y}px`,
          }}
        ></div>
      </div>
      <div id="control" className="d-flex gap-2 justify-content-center mt-3">
        <button className="btn btn-success" onClick={toggleRun}>
          <span className="bi bi-play">&nbsp;{run ? 'PAUSE' : 'RUN'}</span>
        </button>
        <button className="btn btn-primary" onClick={() => setBall(0)}>None</button>
        <button className="btn btn-primary" onClick={() => setBall(1)}>Basketball</button>
        <button className="btn btn-primary" onClick={() => setBall(2)}>Football</button>
        <button className="btn btn-primary" onClick={() => setBall(3)}>Volleyball</button>
        <button className="btn btn-primary" onClick={() => setBall(4)}>Human</button>
        <button className="btn btn-primary" onClick={() => setBall(5)}>Cartoon</button>
        <button className="btn btn-primary" onClick={() => setBall(6)}>Logo</button>
      </div>
    </div>
  );
};

export default Animation;