import Tab from "../components/forms/Tabs/Tab";

const FeedbackLoop = () => {
    return (
    <>
        <p>Feedback loop</p>
        <div style={{display: "flex", flexDirection: "row"}}>
        <Tab hovered={true} label="Hello"/>
        <Tab hovered={false} label="Another"/>
        </div>
    </>
)};

export default FeedbackLoop;