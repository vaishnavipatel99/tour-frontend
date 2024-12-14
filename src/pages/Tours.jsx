import React, { useState, useEffect } from 'react';
import CommonSection from '../shared/CommonSection';
import Aos from "aos";
import "aos/dist/aos.css";
import '../styles/tour.css';
import TourCard from './../shared/TourCard';
import SearchBar from './../shared/SearchBar';
import NewsLetter from './../shared/NewsLetter';
import { Container, Row, Col } from 'reactstrap';

import useFetch from '../hooks/useFetch';
import { BASE_URL } from '../utils/config';

const Tours = () => {
  // Smooth scroll animation with AOS
  useEffect(() => {
    Aos.init({ duration: 2000 });
  }, []);

  const [currentPage, setCurrentPage] = useState(1);

  // Fetch tours and tour count
  const {
    data: tours,
    loading,
    error
  } = useFetch(`${BASE_URL}/tours?page=${currentPage - 1}&limit=12`); // Added limit to fetch only 12 tours

  const { data: tourCount } = useFetch(`${BASE_URL}/tours/search/getTourCount`);

  // Calculate total pages based on tour count (assuming 12 tours per page)
  const totalPages = Math.ceil(tourCount / 12);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentPage]);

  return (
    <>
      <CommonSection title={"All Tours"} />

      <section>
        <Container>
          <Row>
            <SearchBar />
          </Row>
        </Container>
      </section>

      <section className='pt-0'>
        <Container>
          {loading && <h4 className='text-center pt-5'>Loading...........</h4>}
          {error && <h4 className='text-center pt-5'>{error}</h4>}

          {!loading && !error && (
            <Row>
              {tours?.map(tour => (
                <Col lg='3' md='6' sd='6' className='mb-4' key={tour._id} data-aos="fade-up">
                  <TourCard tour={tour} />
                </Col>
              ))}

              {/* Pagination Section (Commented Out) */}
              {/* <Col lg='12'>
                <div className="pagination-outer">
                  <ul className="pagination d-flex align-items-center justify-content-center mt-4 gap-3">
                    Previous Page Button
                    <li>
                      <a
                        className="page-link"
                        onClick={() => setCurrentPage(currentPage > 1 ? currentPage - 1 : 1)}
                        style={{ cursor: 'pointer' }}
                      >
                        &laquo;
                      </a>
                    </li>

                    Page Numbers
                    {[...Array(totalPages).keys()].map((number) => (
                      <li key={number}>
                        <a
                          className={`page-link ${currentPage === number + 1 ? "active" : ""}`}
                          onClick={() => setCurrentPage(number + 1)}
                          style={{ cursor: 'pointer' }}
                        >
                          {number + 1}
                        </a>
                      </li>
                    ))}

                    Next Page Button
                    <li>
                      <a
                        className="page-link"
                        onClick={() => setCurrentPage(currentPage < totalPages ? currentPage + 1 : totalPages)}
                        style={{ cursor: 'pointer' }}
                      >
                        &raquo;
                      </a>
                    </li>
                  </ul>
                </div>
              </Col> */}
              {/* End of Pagination Section */}
            </Row>
          )}
        </Container>
      </section>

      <NewsLetter />
    </>
  );
};

export default Tours;
