export default function Square(props) {
  return (
    <div
      className="square"
      style={{
        height: "100px",
        width: "100%",
        border: "1px solid",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}

      onClick={props.onclick}
    >
      <h5>{props.value}</h5>
    </div>
  );
}
