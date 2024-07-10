import React, {useState} from 'react';
import {Button, Input} from "components/forms";
import {postRequest} from "utils/api"
import {authProvider} from "../../utils/auth";
import {useNavigate} from "react-router-dom";

const InvitePage = () => {
	const navigate = useNavigate();
	const [value, setValue] = useState('');

	const handleChange = (e) => {
		setValue(e.target.value);
	};
	const handleClick = async () => {
		const t = {
			"email": value
		}
		const response = await postRequest('/user/invite/', t);
		console.log(response)

	};
	const handleSignout= async () => {
		try {
			await authProvider.signout();
			navigate(`/login`);
		} catch (error) {
			console.log(error.message);
		}
	};

	return (
		<>
			<Input
				label="Email"
				placeholder="Enter email..."
				onChange={handleChange}
			/>
			<Button icon="google" onClick={handleClick} text="invite"/>
			<Button onClick={handleSignout} text="Sign Out" />
		</>
	);
};

export default InvitePage;