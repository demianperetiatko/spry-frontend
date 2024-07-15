import { Tabs } from "components/forms";

const FeedbackLoop = () => {
    return (
    <>
        <p>Feedback loop</p>
        <div style={{display: "flex", flexDirection: "row", gap: "20px"}}>
            <Tabs labels={["Hello", "You", "Me"]}/>
        </div>
    </>
    )
};

export default FeedbackLoop;