import React, {useEffect, useState} from 'react';

import {Button, Dialog} from "components/forms";
import {Body2Medium, Body2} from "styles/Typography";
import {useAgendaStore} from "store/useAgendaStore";
import {getRequest, deleteRequest} from "utils/api";

const DeleteTemplatePopUp = () => {
    const {isOpenDelete, agendaTemplateId, toggleOpenDelete, setAgendaTemplateId, setNeedsUpdate} = useAgendaStore();

    const [title, setTitle] = useState('');


    useEffect(() => {
        const fetchData = async () => {
            if (isOpenDelete && agendaTemplateId) {
                try {
                    const result = await getRequest("/agenda/", {template_id: agendaTemplateId});
                    if (result.length === 1) {
                        setTitle(result[0].title);
                    }

                } catch (error) {
                    console.error("Error fetching data:", error);
                }
            }
        };
        fetchData();
    }, [isOpenDelete, agendaTemplateId])

    const handleClose = () => {
        toggleOpenDelete();
        setNeedsUpdate(true);
        setAgendaTemplateId(null);
    };

    const handleDelete = async () => {
        try {
            await deleteRequest(`/agenda/${agendaTemplateId}`);
            handleClose();
        } catch (error) {
            console.error("Error fetching data:", error);
        }

    }
    if (!title) return null;

    return (
        <Dialog
            title={"Delete agenda template"}
            isOpen={isOpenDelete} onClose={() => handleClose()}
            dialogControlButtons={[
                <Button text="Cansel" type="secondary" onClick={handleClose}/>,
                <Button text="Delete" type="black" onClick={handleDelete}/>
            ]}
            width={"400px"}
        >
            <Body2>Are you sure you want to delete template <Body2Medium>{title}</Body2Medium>? This action cannot be
                undone.</Body2>
        </Dialog>
    );
};

export default DeleteTemplatePopUp;