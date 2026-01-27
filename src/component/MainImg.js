import img_6 from './assets/images/img_6.jpg';

export default function MainImg() {
  return (
    <div className="container">
      <div className="row">
        <div className="col-12 p-0">
          <img 
            src={img_6} 
            alt="Logo" 
            className="img-fluid w-100 mt-3 border border-primary " 
            style={{ 
              height: '50vh', 
              objectFit: 'cover',
            }} 
          />
        </div>
      </div>
    </div>
  );
}
