import React, {useEffect, useState} from 'react';

import {Input, Editor, Dialog, Button} from "components/forms";
import {getRequest, postRequest} from "utils/api";


const CreateEditAgendaPage = ({isOpen, onClose, agendaID = 2}) => {
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');

    useEffect(() => {
        const fetchData = async () => {
            if (isOpen && agendaID) {
                try {
                    const result = await getRequest("/agenda/", {template_id: agendaID});
                    if (result.length === 1) {
                        setTitle(result[0].title);
                        setDescription(result[0].description);
                    }

                } catch (error) {
                    console.error("Error fetching data:", error);
                }
            }
        };
        fetchData();
    }, [isOpen, agendaID])

    const handleCancel = () => {
        onClose();
    };
    const handleSave = async () => {
        const data = {
            title: title,
            description: description,
        }
        try {
            await postRequest("/agenda/", data);
            onClose();
        } catch (error) {
            console.error("Error fetching data:", error);
        }
    };

    return (
        <Dialog title={"Create agenda template"} isOpen={isOpen} onClose={() => onClose()}
                dialogControlButtons={[
                    <Button text="Cansel" type="secondary" onClick={handleCancel}/>,
                    <Button text="Save" onClick={handleSave}/>
                ]}
        >
            <Input label="Name" value={title} onChange={setTitle}/>
            <Editor label="Contest" value={description} onChange={setDescription}/>
        </Dialog>
    );
};

export default CreateEditAgendaPage;