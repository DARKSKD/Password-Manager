import './index.css'
import {v4 as uuidv4} from 'uuid'
import {Component} from 'react'
import Card from '../Card'

class PasswordManager extends Component {
  state = {
    site: '',
    username: '',
    password: '',
    passwordList: [],
    counter: 0,
    search: '',
    isChecked: false,
  }

  submitted = event => {
    event.preventDefault()
    const {site, username, password} = this.state
    const item = {
      id: uuidv4(),
      site,
      username,
      password,
    }
    this.setState(prevState => ({
      passwordList: [...prevState.passwordList, item],
      counter: prevState.counter + 1,
      site: '',
      username: '',
      password: '',
    }))
  }

  onDelete = id => {
    const {passwordList} = this.state
    const filteredList = passwordList.filter(each => each.id !== id)
    this.setState({
      passwordList: filteredList,
      counter: filteredList.length,
    })
  }

  websiteChange = event => {
    this.setState({site: event.target.value})
  }

  usernameChange = event => {
    this.setState({username: event.target.value})
  }

  passwordChnage = event => {
    const pass = event.target.value
    this.setState({password: pass})
  }

  changedInput = event => {
    this.setState({search: event.target.value})
  }

  checked = () => {
    this.setState(prevState => ({isChecked: !prevState.isChecked}))
  }

  render() {
    const {search, passwordList, password} = this.state
    const {site, username, counter, isChecked} = this.state

    const filteredList = passwordList.filter(each =>
      each.site.toLowerCase().includes(search.toLowerCase()),
    )

    return (
      <div className="container">
        <div className="header">
          <img
            className="logo"
            src="https://assets.ccbp.in/frontend/react-js/password-manager-logo-img.png"
            alt="app logo"
          />
        </div>

        <div className="body-1">
          <form className="box">
            <h1 className="heading">Add New Password</h1>
            <div className="input-box">
              <div className="icon-box">
                <img
                  className="icon"
                  src="https://assets.ccbp.in/frontend/react-js/password-manager-website-img.png"
                  alt="website"
                />
              </div>
              <input
                className="input"
                placeholder="Enter Website"
                value={site}
                onChange={this.websiteChange}
              />
            </div>
            <div className="input-box">
              <div className="icon-box">
                <img
                  className="icon"
                  src="https://assets.ccbp.in/frontend/react-js/password-manager-username-img.png"
                  alt="username"
                />
              </div>
              <input
                className="input"
                placeholder="Enter Username"
                value={username}
                onChange={this.usernameChange}
              />
            </div>
            <div className="input-box">
              <div className="icon-box">
                <img
                  className="icon"
                  src="https://assets.ccbp.in/frontend/react-js/password-manager-password-img.png"
                  alt="password"
                />
              </div>
              <input
                className="input"
                placeholder="Enter Password"
                type="password"
                value={password}
                onChange={this.passwordChnage}
              />
            </div>
            <div className="btn-box">
              <button type="submit" className="button" onClick={this.submitted}>
                Add
              </button>
            </div>
          </form>
          <div className="box-img">
            <img
              className="image"
              src="https://assets.ccbp.in/frontend/react-js/password-manager-sm-img.png"
              alt="password manager"
            />
          </div>
        </div>

        <div className="body-2">
          <div className="body-2-head">
            <div className="left-head">
              <h1 className="heading">Your Passwords</h1>
              <p className="count">{counter}</p>
            </div>
            <div className="search-box">
              <div>
                <img
                  className="icon-box"
                  src="https://assets.ccbp.in/frontend/react-js/password-manager-search-img.png"
                  alt="search"
                />
              </div>
              <div>
                <input
                  type="search"
                  className="searchBox"
                  onChange={this.changedInput}
                  value={search}
                />
              </div>
            </div>
          </div>
          <div className="sub-con">
            <hr className="line" />
            <div className="showPass">
              <input
                type="checkbox"
                id="showPassword"
                onChange={this.checked}
              />
              <label htmlFor="showPassword" className="showPassword">
                Show Passwords
              </label>
            </div>
          </div>
          {filteredList.length !== 0 ? (
            <ul className="list">
              {filteredList.map(each => (
                <Card
                  states={each}
                  onDelete={this.onDelete}
                  key={each.id}
                  isChecked={isChecked}
                />
              ))}
            </ul>
          ) : (
            <div className="noPassCon">
              <img
                className="no_password"
                src="https://assets.ccbp.in/frontend/react-js/no-passwords-img.png"
                alt="no passwords"
              />
              <p className="para">No Passwords</p>
            </div>
          )}
        </div>
      </div>
    )
  }
}

export default PasswordManager
