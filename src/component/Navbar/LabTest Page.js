import { useParams } from "react-router-dom";

export default function LabTest() {
  const { name } = useParams();

  useEffect(() => {
    fetch(`YOUR_API?search=${name}`)
      .then((res) => res.json())
      .then((data) => setList(data));
  }, [name]);

  return (
    <div>
      <h2>Results for: {name}</h2>
      {list.map(item => (
        <div key={item.id}>{item.name}</div>
      ))}
    </div>
  );
}
