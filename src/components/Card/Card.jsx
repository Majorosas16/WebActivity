const Card = ({title, price, add}) => {

    const handleClick = () => {
        add(title, price);
    }

    return(
        <>
        <h1>{title}</h1>
        <p>{price}</p>
        <button onClick={handleClick}>Add</button> 
        </>
    )
}
export default Card;