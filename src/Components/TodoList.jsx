import { useState } from "react";
import Todoitem from "./Todoitem";

function TodoList(props) {
    const activityArray=props.activityArray
    const setActivityArray=props.setActivityArray

    return (
        <div className="bg-[#A3B3FF] p-2 flex-grow">
            <h1 className="text-xl font-medium">Today's Activity</h1>
              {activityArray.length===0?<p>You haven't added anthing yet!</p>:""}

            {activityArray.map((item, index) => (
                <Todoitem
                    id={item.id}
                    item={item}
                    index={index}
                    activityArray={activityArray}
                    setActivityArray={setActivityArray}
                />
            ))}
          
        </div>
    );
}

export default TodoList;