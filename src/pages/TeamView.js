import Select from "../components/forms/Select/Select";
import {useState} from "react";
import {Body1} from "../styles/Typography";

const TeamView = () => {
    const [value, setValue] = useState("");

    const handleChange = (newValue) => {
        setValue(newValue.label);
    };

    const options = [
        {value: "value1", label: "Value 1"},
        {value: "value2", label: "Value 2"},
        {value: "value3", label: "Value 3"},
        {value: "value3", label: "Value 4"},
    ]

    return (
        <>
            <p>Team view</p>
            <div style={{
                display: "flex",
                flexDirection: "row",
                gap: "200px",
                marginLeft: "20px"
            }}>
                <div>
                <Body1>Non optional popup</Body1>
                <Select optional={false} value={value} options={options} onChange={handleChange}/>
                </div>
                <div>
                <Body1>Optional popup</Body1>
                <Select optional={true} value={value} options={options} onChange={handleChange}/>
                </div>
            </div>
        </>
    )
};

export default TeamView;
