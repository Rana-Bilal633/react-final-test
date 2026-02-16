// import React, { useEffect, useState } from "react";
// function FetchData() {
// const [data, setData] = useState([]);
// const fetchData = () => {
// fetch("https://jsonplaceholder.typicode.com/posts")
// .then(res => res.json())
// .then(res => setData(res));
// };
// useEffect(() => {
// fetchData();
// }, [fetchData]);
// return (
// <div>
// {data.map(item => (
// <p>{item.title}</p>
// ))}
// </div>
// );
// }
// export default FetchData;

// There is a problem in a useeffect function we gives the fetched function in [] of useeffect so it causes the problem of infinite loop of 