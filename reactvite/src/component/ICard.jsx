import React from 'react'

function ICard(props) {
  return (
    <div
      style={{
        border: '10px solid red',
        height: '400px',
        width: '250px',
        marginLeft: '50px',
        marginTop: '50px',
        textAlign: 'center',
        boxSizing: 'border-box',
        overflow: 'hidden'
      }}
    >

      <h2
        style={{
          backgroundColor: 'brown',
          color: 'white',
          margin: '0',
          padding: '8px',
          fontSize: '20px'
        }}
      >
        ABES Engineering College
      </h2>

      {/* Passport-size photo */}
      {props.data.pic && (
        <img
          src={props.data.pic}
          alt="Student"
          style={{
            width: '90px',
            height: '120px',
            objectFit: 'cover',
            marginTop: '10px'
          }}
        />
      )}

      <h3 style={{ margin: '8px 0', fontSize: '16px' }}>
        Roll: {props.data.roll}
      </h3>

      <h3 style={{ margin: '8px 0', fontSize: '16px' }}>
        Name: {props.data.name}
      </h3>

      <h3 style={{ margin: '8px 0', fontSize: '16px' }}>
        Branch: {props.data.branch}
      </h3>

    </div>
  )
}

export default ICard