import { Tabs } from "components/forms/index";

const FeedbackLoop = () => {
    return (
    <>
        <p>Feedback loop</p>
        <div style={{display: "flex", flexDirection: "row", gap: "20px"}}>
            <p>Non hovered tabs</p>
            <Tabs labels={["Hello", "You", "Me"]} hovered={false}/>
            <p></p>
            <p>Hovered tabs</p>
            <Tabs labels={["How", "Are", "You"]} hovered={true}/>
        </div>
    </>
    )
};

export default FeedbackLoop;