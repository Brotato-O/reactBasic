import { Fragment } from "react"
import React from "react"
import ChildComponent from "./ChildComponent"
import AddComponent from "./AddComponent"

class MyComponent extends React.Component  {
    

    
    state = {
        job: [
            { id: '1', title: 'Developer', salary: '500' },
            { id: '2', title: 'Tester', salary: '400' },
            { id: '3', title: 'Project Manager', salary: '1000' },
        ]
    }
    addJob= (job) => {
        this.setState({
            job: [...this.state.job, job]
        })
    }
    
    deleteJob = (job) => {
        let currentJob= this.state.job
        currentJob= currentJob.filter(item => item.id !== job.id)
        this.setState({
            job: currentJob
        })
    }

    render () {
        return (
        <>
            <AddComponent addJob= {this.addJob} />
            <ChildComponent {...this.state} deleteJob= {this.deleteJob}/>
        </>
        )
    }
}
export default MyComponent