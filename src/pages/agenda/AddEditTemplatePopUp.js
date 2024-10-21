import React, {useEffect, useState} from 'react';

import {Input, Editor, Dialog, Button} from "components/forms";
import {getRequest, postRequest, putRequest} from "utils/api";
import {useAgendaStore} from "store/useAgendaStore";


const AddEditTemplatePopUp = () => {
    const {isOpen, agendaTemplateId, toggleOpen, setAgendaTemplateId, setNeedsUpdate} = useAgendaStore();

    const [data, setData] = useState({title: "", description: ""});
    const [error, setError] = useState({title: "", description: ""});

    useEffect(() => {
        const fetchData = async () => {
            setData({title: "", description: ""})
            setError({});
            if (isOpen && agendaTemplateId) {
                try {
                    const result = await getRequest("/agenda/", {template_id: agendaTemplateId});
                    setData(result);
                } catch (error) {
                    const parsedError = JSON.parse(error.message);
                    console.error("Error fetching data:", parsedError.message);
                }
            }
        };
        fetchData();
    }, [isOpen, agendaTemplateId]);

    const handleClose = () => {
        toggleOpen();
        setNeedsUpdate(true);
        setAgendaTemplateId(null);
    };

    const handleSave = async () => {
        setError({});
        try {
            if (agendaTemplateId) {
                await putRequest(`/agenda/${agendaTemplateId}/`, data);
            } else {
                await postRequest("/agenda/", data);
            }
            handleClose();
        } catch (error) {
            const parsedError = JSON.parse(error.message);
            if (parsedError.status === 422) {
                setError(parsedError.errors);
            } else {
                console.error("Error fetching data:", parsedError.message);
            }
        }
    };

    const handleInputChange = (field, value) => {
        setData(prev => ({...prev, [field]: value}));
    };

    return (
        <Dialog title={"Create agenda template"} isOpen={isOpen} onClose={handleClose}
                dialogControlButtons={[
                    <Button text="Cancel" type="secondary" onClick={handleClose}/>,
                    <Button text="Save" onClick={handleSave}/>
                ]}
                width={"560px"}
        >
            <Input label="Name" value={data.title} onChange={(value) => handleInputChange('title', value)}
                   errorMessage={error?.title}/>
            <Editor label="Content" value={data.description}
                    onChange={(value) => handleInputChange('description', value)} errorMessage={error?.description}/>
        </Dialog>
    );
};

export default AddEditTemplatePopUp;