export default function NumberInput(props) {
    return (
        <>
            <input
                type="number"
                id={props.id}
                name={props.name}
                placeholder={props.placeholder}
                className={props.class}
            />
        </>
    )
}