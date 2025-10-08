import React from "react"

class AddComponent extends React.Component {
    state = {
        title: '',
        salary: '',
        
    }

    handleChangetitle = (event) => {
        this.setState({
            title: event.target.value
        })
    }

    hanldeChangesalary = (event) => {
        this.setState({
            salary: event.target.value
        })
    }

    handleSubmit = (event) => {
        event.preventDefault()
        const job= {
            id: Math.floor(Math.random() * 1001),
            title: this.state.title,
            salary: this.state.salary
        }
        this.props.addJob(job)
        console.log(this.state)
    }

    render() {
        return (
            <form action="/action_page.php">
                <label htmlFor="fname">Title:</label><br />
                <input type="text" onChange={(event) => this.handleChangetitle(event)} value={this.state.title} /><br />
                <label htmlFor="lname">Salary:</label><br />
                <input type="text" onChange={(event) => this.hanldeChangesalary(event)} value={this.state.salary} /><br /><br />
                <input type="submit" onClick={(event) => this.handleSubmit(event)} value="Submit" />
            </form>
        )
    }
}
export default AddComponent