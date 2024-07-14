import React, {useState} from "react"
import { Tab } from "components/forms/index"

const Tabs = ({labels, hovered}) => {
    const [selected, setSelected] = useState(-1);

    const handleClick = (label) => {
        setSelected(labels.indexOf(label.target.innerHTML));
    }

    return (
        <>
            {labels.map((label) =>
            <Tab label={label} hovered={hovered} selected={labels.indexOf(label) === selected} onClick={handleClick}/>)}
        </>
    )
}

export default Tabs;