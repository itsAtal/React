export default function InputField(props) {
    const handleChange = (event) => {
        if (props.onChange) {
            props.onChange(event.target.value);
        }
    };

    return (
        <>
            <input
                type="text"
                value={props.value}
                placeholder={props.placeholder}
                className={props.class}
                name={props.name}
                id={props.id}
                onChange={handleChange}
            />
        </>
    )
}