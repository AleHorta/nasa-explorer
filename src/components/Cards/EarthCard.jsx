import Card from "./Card";

function EarthCard({ imageUrl }) {
  return (
    <Card>
      <img src={imageUrl} alt="Earth from space" style={{ width: "100%" }} />
    </Card>
  );
}
export default EarthCard;