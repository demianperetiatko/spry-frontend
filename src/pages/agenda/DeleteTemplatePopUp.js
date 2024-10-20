import React, {useEffect, useState} from 'react';

import {Dialog} from "components/forms";
import {useAgendaStore} from "store/useAgendaStore";
import {getRequest} from "utils/api";


const DeleteTemplatePopUp = () => {
    const {isOpenDelete, agendaTemplateId, toggleOpenDelete, setAgendaTemplateId} = useAgendaStore();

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
        setAgendaTemplateId(null);
    };

    return (
        <Dialog title={"Create agenda template"} isOpen={isOpenDelete} onClose={() => handleClose()}>
            <div>{title}</div>
        </Dialog>
    );
};

export default DeleteTemplatePopUp;