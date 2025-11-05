import React, { useEffect } from 'react';
import { useParams } from 'react-router-dom';
import jobdata from './jobdata';
import Apply from './Apply';

const JobDetails = () => {
  const { id } = useParams();
  const job = jobdata.find((item) => item.id === id);

  useEffect(() => {
    window.scrollTo(0, 0);
    if (job) {
      document.title = `${job.title} - AHS Careers`;
    }
  }, [job]);

  if (!job) {
    return <div className="p-6 text-red-600 text-center text-lg md:text-4xl lg:text-lg">Job not found.</div>;
  }

  return (
    <div className='py-5 lg:py-0'>
    <div className="max-w-1xl mx-auto  p-3 lg:p-6 bg-white mt-20 md:mt-33 lg:mt-22 ">
      <h1 className="text-3xl md:text-5xl lg:text-3xl font-bold text-blue-800 mb-2">{job.title}</h1>
      <p className="text-gray-600 text-md md:text-3xl lg:text-md mb-4">{job.location}</p>

      <div className="text-gray-800 text-justify text-md  md:text-2xl lg:text-lg mb-4">
        {job.description}
      </div>

      {job.jobdescription && (
        <p className="text-gray-700 text-md md:text-2xl lg:text-lg mb-4 text-justify">{job.jobdescription}</p>
      )}

      {(job.information1 || job.information2 || job.information3 || job.information4) && (
        <ul className="space-y-2 mt-2">
  {job.information1 && (
    <li className="flex items-start gap-2 text-md md:text-2xl lg:text-lg">
      <span className="mt-2 w-2 h-2 rounded-full bg-blue-600 flex-shrink-0"></span>
      <span className="text-gray-700">{job.information1}</span>
    </li>
  )}
  {job.information2 && (
    <li className="flex items-start gap-2 text-md md:text-2xl lg:text-lg">
      <span className="mt-2 w-2 h-2 rounded-full bg-blue-600 flex-shrink-0"></span>
      <span className="text-gray-700">{job.information2}</span>
    </li>
  )}
  {job.information3 && (
    <li className="flex items-start gap-2 text-md md:text-2xl lg:text-lg">
      <span className="mt-2 w-2 h-2 rounded-full bg-blue-600 flex-shrink-0"></span>
      <span className="text-gray-700">{job.information3}</span>
    </li>
  )}
  {job.information4 && (
    <li className="flex items-start gap-2 text-md md:text-2xl lg:text-lg">
      <span className="mt-2 w-2 h-2 rounded-full bg-blue-600 flex-shrink-0"></span>
      <span className="text-gray-700">{job.information4}</span>
    </li>
  )}
</ul>

      )}
    </div>
    <Apply/>
    </div>
  );
};

export default JobDetails;
