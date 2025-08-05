import React from "react";
import { useState } from "react";

const ImageCard = React.memo(({ url, author, id,height=300,width=200 }) => {
    const [isValid, setIsValid] = useState(true);
    if(!id && id!== 0) return null;
    const src = `https://picsum.photos/id/${id}/${width}/${height}.webp`;
    return isValid?(
      <div className='card'>
        <img src={src} alt={author} loading='lazy' onError={()=>setIsValid(false)}/>
        <h1>{author}</h1>
      </div>
    ):null;
});

export default ImageCard;