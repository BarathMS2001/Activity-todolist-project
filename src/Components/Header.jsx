function Header(props){
    return(
        <>
        <h1 className='text-3xl font-medium'>Hello {props.name}!</h1>
        <p className="text-xl">I help you manage Your Activities :)</p>
        </>
    )
}


export default Header;