import { useState } from "react";

function Events() {
  const [like, setLike] = useState(false);
const[count,setCount]=useState(0)

  return (
    <div style={{ textAlign: "center", padding: "20px" }}>
        <h1>Events</h1>
        <img src="https://blog.imago-images.com/hs-fs/hubfs/imago0058449704h.jpg?width=1140&height=758&name=imago0058449704h.jpg"alt="" style={{width:"500px", height:"500px"}}/>
      <br/>
      <button onClick={() => {
        setCount(count+1)
        setLike(!like)
      }}>
        {count===0?"🤍":"💗"}
         {count}
      </button>
    </div>
  );
}

export default Events;
