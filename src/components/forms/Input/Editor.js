import React, {useEffect, useRef} from 'react';
import ReactQuill from 'react-quill';
import 'react-quill/dist/quill.snow.css';
import {Label} from "components/forms";
import styled, {css} from "styled-components";
import {Body1, Body2} from "styles/Typography";

const Editor = ({value, onChange, label, size = "small", placeholder = "Enter"}) => {
    const quillRef = useRef(null);

    useEffect(() => {
        if (quillRef.current) {
            const editor = quillRef.current.getEditor();
            editor.setContents(editor.clipboard.convert(value));
        }
    }, []);

    const handleChange = (content) => {
        onChange(content);
    };

    return (
        <InputGroup size={size}>
            <Label text={label} size={size}/>
            <ReactQuill
                ref={quillRef}
                value={value}
                onChange={handleChange}
                modules={{
                    toolbar: {
                        container: [
                            ['bold', 'italic', 'underline'],
                            [{'list': 'ordered'}, {'list': 'bullet'}],
                        ],
                        handlers: {}
                    },
                }}
                formats={[
                    'header', 'bold', 'italic', 'underline',
                    'list', 'bullet', 'link', 'image',
                ]}
                placeholder={placeholder}
            />
        </InputGroup>
    );
};

export const InputGroup = styled.div`
    display: flex;
    flex-direction: column;
    width: 100%;
    ${({size}) => size === 'small' ? css`
        ${Body2}
    ` : css`
        ${Body1}
    `}
`;

export default Editor;
