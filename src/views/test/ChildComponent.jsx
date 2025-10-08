import React from "react"

class ChildComponent extends React.Component {

    state = {
        show: true
    }
    changeStateShow = () => {
        this.setState({
            show: !this.state.show
        })
    }
    onClickDelete = (job) => {
        this.props.deleteJob(job)
    }
    render() {
        const { job } = this.props

        return (
            <>
                {this.state.show ?
                    <>
                        <div>This is child component</div>
                        <div><button onClick={() => this.changeStateShow()}>Show</button></div>
                    </>
                    :
                    <>
                        {job.map((item, index) => {
                            return (
                                <div key={item.id}>{item.title} - {item.salary}
                                    <span><button onClick= {()=> this.onClickDelete(item)}>X</button></span>
                                </div>
                            )
                        })}
                        <div><button onClick={() => this.changeStateShow()}>Hide</button></div>
                    </>
                }
            </>
        )
    }

}
export default ChildComponent