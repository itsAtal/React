export default function TextArea(props) {
    return (
        <>
            <textarea
                placeholder={props.placeholder}
                type="text"
                rows={props.rows}
                className={props.class}
            ></textarea>
        </>
    )
}