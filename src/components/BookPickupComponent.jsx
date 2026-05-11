const BookPickupComponent = () => {
    return (
        <form >
            <input type="datetime-local"
                className="form-control"
                placeholder="Order Date"
            />

            <input type="datetime-local"
                className="form-control"
                placeholder="due-date"
            />

        </form>
    )
}