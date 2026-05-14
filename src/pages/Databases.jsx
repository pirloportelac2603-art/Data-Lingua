import React from 'react'
import mysqlImg from '../assets/mysql.jpg'
import postgreImg from '../assets/postgre.jpg'
import baner from '../assets/ban.jpg'

const Databases = () => {
    return (
        <>
 <div className='hero-data'>
    <h1>What is a Database?</h1>
    <p>
        A <strong>database</strong> is an organized collection of data that can be stored, managed, and accessed electronically.
        Databases are commonly managed using a <strong>database management system (DBMS)</strong>.
        Together, the data, the DBMS, and related applications are commonly referred to as a database system.
    </p>
</div>

<div className="card-mysql">
    <img src={mysqlImg} alt="MySQL" />

    <div className='card-mysql-text'>
        <h2>MySQL</h2>
        <p>
            MySQL is an open-source relational database management system (RDBMS).
            It is widely used in web applications and is known for its compatibility, performance, and ease of deployment.
            MySQL is maintained by Oracle Corporation and supports SQL for managing structured data.
        </p>
    </div>
</div>

<div className="card-postgres">
    <div className='card-postgres-text'>
        <h2>PostgreSQL</h2>
        <p>
            PostgreSQL is an open-source object-relational database management system (ORDBMS).
            It supports SQL standards and advanced data types, including JSON and JSONB.
            PostgreSQL is developed by a global open-source community and is recognized for reliability and extensibility.
        </p>
    </div>
    <img src={postgreImg} alt="PostgreSQL" />
</div>

<h2 className='title-table'>Technical Characteristics</h2>
<div className="table-container">
    <table>
        <thead>
            <tr>
                <th>Feature</th>
                <th>MySQL</th>
                <th>PostgreSQL</th>
            </tr>
        </thead>
        <tbody>
            <tr>
                <td>System Type</td>
                <td>Relational (RDBMS)</td>
                <td>Object-Relational (ORDBMS)</td>
            </tr>
            <tr>
                <td>Architecture</td>
                <td>Thread-based</td>
                <td>Process-based</td>
            </tr>
            <tr>
                <td>JSON Support</td>
                <td>JSON data type support</td>
                <td>JSON and JSONB support</td>
            </tr>
            <tr>
                <td>Concurrency</td>
                <td>MVCC with storage engine support</td>
                <td>MVCC</td>
            </tr>
            <tr>
                <td>Extensibility</td>
                <td>Plugin support</td>
                <td>Custom types and functions</td>
            </tr>
        </tbody>
    </table>
</div>

<div className="baner-img"><img src={baner} alt="" /></div>

<h2 className='title-table'>Pros & Cons Analysis</h2>
<div className="table-container">
    <table>
        <thead>
            <tr>
                <th>Database</th>
                <th>Advantages (Pros)</th>
                <th>Disadvantages (Cons)</th>
            </tr>
        </thead>
        <tbody>
            <tr>
                <td>MySQL</td>
                <td>
                    <ul>
                        <li>Widely adopted</li>
                        <li>Easy to configure</li>
                        <li>Strong community support</li>
                    </ul>
                </td>
                <td>
                    <ul>
                        <li>Fewer advanced SQL features</li>
                        <li>Some features depend on storage engine</li>
                        <li>Less extensible than PostgreSQL</li>
                    </ul>
                </td>
            </tr>
            <tr>
                <td>PostgreSQL</td>
                <td>
                    <ul>
                        <li>Advanced SQL compliance</li>
                        <li>Extensive feature set</li>
                        <li>Highly extensible</li>
                    </ul>
                </td>
                <td>
                    <ul>
                        <li>Can require more configuration</li>
                        <li>May use more system resources</li>
                        <li>Steeper learning curve</li>
                    </ul>
                </td>
            </tr>
        </tbody>
    </table>
</div>
        </>
    )
}

export default Databases
