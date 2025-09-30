
function Cricket(props) {
  return (
    <div className='cricket'>
        <figure>
            <img src={props.path} alt=''/>
            <figcaption>
                <h2>{props.title}</h2>
                <p>{props.cath}</p>
            </figcaption>
        </figure>
      
    </div>
  )
}

export default Cricket
