import React from 'react'
import "./styles.css"
import compare from '../assets/compare.jpg'

const Compare = () => {
  return (
    <>
      <h1 className='title-compare'>Comparatives & Superlatives</h1>

<div className="conten-compare">

  <div className="grammar">

    <div class="comparative">
      <h2>Comparatives</h2>
      <p>Use them to compare <strong>two</strong> elements and describe differences between them.</p>
      <p><strong>Short words:</strong> Add <em>-er</em> (Fast → Fast<strong>er</strong>) <br />
        <strong>Long words:</strong> Use <em>more</em> (More flexible)
      </p>
      <p>
        <span class="highlight">Example:</span>
        "MySQL can be <strong>faster</strong> than SQLite in some scenarios."
      </p>
    </div>

    <div class="superlative">
      <h2>Superlatives</h2>
      <p>Use them to identify one element as having the highest degree within a group.</p>
      <p><strong>Short words:</strong> Add <em>-est</em> (The fast<strong>est</strong>) <br />
        <strong>Long words:</strong> Use <em>the most</em> (The most flexible)
      </p>
      <p>
        <span class="highlight">Example:</span>
        "PostgreSQL is <strong>the most extensible</strong> database in this comparison."
      </p>
    </div>

    <img src={compare} alt="compare" />
  </div>

  <div className="sentense">
    <h2>Comparing MySQL vs PostgreSQL</h2>
    <p style={{ color: '#b0b0b0' }}>Here are 10 examples using these databases:</p><br />
    <ol style={{ paddingLeft: '20px' }}>
      <li>MySQL can be <strong>faster</strong> than PostgreSQL for some simple read operations.</li>
      <li>PostgreSQL is generally <strong>more complex</strong> than MySQL.</li>
      <li>MySQL is <strong>more common</strong> in many web development environments.</li>
      <li>PostgreSQL is often <strong>better</strong> at handling concurrent writes.</li>
      <li>MySQL is usually <strong>easier</strong> to install and configure.</li>
      <li>PostgreSQL is considered one of <strong>the most robust</strong> open-source database systems.</li>
      <li>MySQL can be <strong>smaller</strong> in disk usage for basic setups.</li>
      <li>PostgreSQL is <strong>more flexible</strong> because it supports custom data types.</li>
      <li>MySQL has one of <strong>the largest</strong> user communities among relational databases.</li>
      <li>PostgreSQL is often <strong>better</strong> suited for complex data analysis.</li>
    </ol>
  </div>
</div>
    </>
  )
}

export default Compare
