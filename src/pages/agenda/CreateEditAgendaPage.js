import React, {useState} from 'react';

import {Input, Editor, Dialog, Button} from "components/forms";


const CreateEditAgendaPage = ({isOpen, onClose, agendaID}) => {
    const [name, setName] = useState('');
    const [content, setContent] = useState('');


    const handleCancel = () => {
        onClose();
    };
    const handleSave = () => {

    };

    return (
        <Dialog title={"Create agenda template"} isOpen={isOpen} onClose={() => onClose()}
                dialogControlButtons={[
                    <Button text="Cansel" type="secondary" onClick={handleCancel}/>,
                    <Button text="Save" onClick={handleSave}/>
                ]}
        >
            <Input label="Name" value={name} onChange={setName}/>
            <Editor label="Contest" value={content} onChange={setContent} />
        </Dialog>
    );
};

export default CreateEditAgendaPage;