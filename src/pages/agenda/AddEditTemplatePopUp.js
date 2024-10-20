import React, {useEffect, useState} from 'react';

import {Input, Editor, Dialog, Button} from "components/forms";
import {getRequest, postRequest} from "utils/api";
import {useAgendaStore} from "store/useAgendaStore";


const AddEditTemplatePopUp = () => {
    const {isOpen,agendaTemplateId, toggleOpen, setAgendaTemplateId} = useAgendaStore();

    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');

    useEffect(() => {
        const fetchData = async () => {
            if (isOpen && agendaTemplateId) {
                try {
                    const result = await getRequest("/agenda/", {template_id: agendaTemplateId});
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
    }, [isOpen, agendaTemplateId])

    const handleClose = () => {
        toggleOpen();
        setAgendaTemplateId(null);
    };
    const handleSave = async () => {
        const data = {
            title: title,
            description: description,
        }
        try {
            await postRequest("/agenda/", data);
            toggleOpen();
        } catch (error) {
            console.error("Error fetching data:", error);
        }
    };

    return (
        <Dialog title={"Create agenda template"} isOpen={isOpen} onClose={() => handleClose()}
                dialogControlButtons={[
                    <Button text="Cansel" type="secondary" onClick={handleClose}/>,
                    <Button text="Save" onClick={handleSave}/>
                ]}
        >
            <Input label="Name" value={title} onChange={setTitle}/>
            <Editor label="Contest" value={description} onChange={setDescription}/>
        </Dialog>
    );
};

export default AddEditTemplatePopUp;