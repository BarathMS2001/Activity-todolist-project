function Todoitem(props) {
const actarray=props.activityArray;
    const setactarray=props.setActivityArray
    function HandleDelete(removeid){   

    var temparr=actarray.filter(function(item){
        if(item.id===removeid){
            return false;
        }
        else{
            return true
        }
    })
    setactarray(temparr)
    }
  return (
    <div className="flex justify-between align-middle">
    <p>{props.index + 1}. {props.item.activity}</p>
    <button className="text-red-600" onClick={()=>HandleDelete(props.id)}>Delete</button>
    </div>
    
  );
}

export default Todoitem;