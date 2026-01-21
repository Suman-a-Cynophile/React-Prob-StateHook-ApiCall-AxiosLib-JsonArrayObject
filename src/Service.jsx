import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";

import {useEffect, useState } from "react";

import axios from 'axios';

export default function Service() {
  const[data, setData]=useState([]);
  const[ttl, setTtl]=useState(0);
  const[ind, setInd]=useState(0);
  const[fr, setFr]=useState(0);
  const[dt, setDet]=useState(0);

   let api = () => {
        axios.get("https://api.rootnet.in/covid19-in/stats/latest")
        .then(res=>{

            console.log(res.data)
            setData(res.data.regional)
            console.log(data)
            setTtl(res.data.data.summary.total)
            setInd(res.data.data.summary.confirmedCasesIndian)
            setFr(res.data.data.summary.confirmedCasesForeign)
            setDet(res.data.data.summary.deaths)

        })
    }
    //on load
    useEffect(()=>{
      api()
    },[])

  const Card = ({ title, value, footer, bg, text, icon }) => (
    <div className="col-md-3 col-sm-6 mb-4">
      <div className="card border-0 shadow h-100 rounded-4">
        <div className="card-body d-flex justify-content-between align-items-center">
          <div>
            <h3 className={`fw-bold ${text}`}>{value}</h3>
            <p className="text-muted mb-0">{title}</p>
          </div>
          <div className={`fs-2 ${text}`}>
            <i className={icon}></i>
          </div>
        </div>
        <div className={`card-footer ${bg} text-white small`}>
          {footer}
        </div>
      </div>
    </div>
  );

  return (

    <>
      <h1>Covid API CALL</h1>
      
      
    
    <div className="container-fluid bg-light min-vh-100 p-4">

      {/* TOP STAT CARDS */}
      <div className="row">
        <Card
          title="All Earnings"
          value={ttl}
          footer="10% changes on profit"
          bg="bg-warning"
          text="text-warning"
          icon="bi bi-currency-dollar"
        />

        <Card
          title="Task"
          value={ind}
          footer="28% task performance"
          bg="bg-danger"
          text="text-danger"
          icon="bi bi-calendar-check"
        />

        <Card
          title="Page Views"
          value={fr}
          footer="10k daily views"
          bg="bg-success"
          text="text-success"
          icon="bi bi-file-earmark"
        />

        <Card
          title="Downloads"
          value={dt}
          footer="1k download in App store"
          bg="bg-primary"
          text="text-primary"
          icon="bi bi-hand-thumbs-up"
        />
      </div>

      {/* SECOND ROW */}
      <div className="row">

        {/* SALES PER DAY */}
        <div className="col-md-6 mb-4">
          <div className="card border-0 shadow rounded-4 h-100">
            <div className="card-body">
              <h5 className="mb-3">Sales Per Day</h5>

              <div
                className="bg-primary rounded-4 text-white d-flex align-items-center justify-content-center"
                style={{ height: "220px" }}
              >
                Chart Area
              </div>

              <div className="d-flex justify-content-between mt-3">
                <div>
                  <small className="text-muted">Total Revenue</small>
                  <h5>$4230</h5>
                </div>
                <div>
                  <small className="text-muted">Today Sales</small>
                  <h5>321</h5>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* TOTAL REVENUE */}
        <div className="col-md-6 mb-4">
          <div className="card border-0 shadow rounded-4 h-100">
            <div className="card-body">
              <h5>Total Revenue</h5>

              <div
                className="rounded-circle border mx-auto my-4 d-flex align-items-center justify-content-center"
                style={{ width: "180px", height: "180px" }}
              >
                Donut Chart
              </div>

              <div className="row text-center">
                <div className="col text-danger">
                  Youtube <br /> +16.85%
                </div>
                <div className="col text-primary">
                  Facebook <br /> +45.36%
                </div>
                <div className="col text-info">
                  Twitter <br /> -50.69%
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>

    </div>
    </>
  );
}


