import img_7 from './assets/images/img_7.png';

export default function UpCard() {
  return (
    <div className="container mt-3">
      <div className="row">
        <div className="col-12 p-0">
          <img 
  src={img_7} 
  alt="Logo" 
  className="img-fluid w-100 mt-3 border border-primary" 
  style={{ 
    height: '42vh', 
    objectFit: 'cover',
    objectPosition: 'top',
    borderRadius: '20px'   // ✅ Jitna chaho utna round kar sakte ho
  }} 
/>

        </div>
      </div>
    </div>
  );
}