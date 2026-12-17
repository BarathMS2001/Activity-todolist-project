function Card(props){
    return(
        <div style={{backgroundColor:props.bgcolor}} className=' border rounded-md p-5 flex-grow text-center'>
        <h1 className='text-2xl font-medium'>{props.title}</h1>
        <p>{props.subtitle}</p>
      </div>
      
    )
}

export default Card;