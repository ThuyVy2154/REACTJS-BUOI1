import Banner from "./banner";
import Item from "./item";

export default function Body() {
  return (
    <main className="container">
      <Banner />
      <div className="row">
        <Item />
        <Item />
        <Item />
        <Item />
      </div>
    </main>
  );
}