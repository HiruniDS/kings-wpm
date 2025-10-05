// ReplyCustomization.jsx
import React, { useEffect, useState } from "react";
import axios from "axios";
import "../assets/css/ReplyCustomization.css";

const ReplyCustomization = () => {
  const [customizations, setCustomizations] = useState([]);
  const [selectedReply, setSelectedReply] = useState(null);
  const [viewReply, setViewReply] = useState(null);
  const [replyText, setReplyText] = useState("");
  const [alternativeOptions, setAlternativeOptions] = useState("");
  const [quote, setQuote] = useState("");
  const [attachments, setAttachments] = useState([]);

   // NEW: state for enlarged image modal
  const [selectedImage, setSelectedImage] = useState(null);

  // Fetch all customization requests
  const fetchCustomizations = async () => {
    try {
      const res = await axios.get("http://localhost:8070/api/customization");
      setCustomizations(res.data.customizations);
    } catch (err) {
      console.error("Error fetching customizations:", err);
    }
  };

  useEffect(() => {
    fetchCustomizations();
  }, []);

  // Open reply editor
  const handleReplyClick = (customization) => {
    setSelectedReply(customization);
    setReplyText(customization.response?.description || "");
    setAlternativeOptions(customization.response?.alternativeOptions || "");
    setQuote(customization.response?.quote || "");
  };

  // Save or update reply
  const handleSaveReply = async () => {
    if (!selectedReply) return;
    try {
      const updatedResponse = {
        description: replyText,
        alternativeOptions,
        quote,
        responseTime: new Date(),
        attachments: attachments.length ? attachments.map((f) => f.name) : [],
      };

      const res = await axios.put(
      `http://localhost:8070/api/customization/${selectedReply._id}`,
      {
        response: updatedResponse,
        status: "Replied",
      }
    );


      setCustomizations((prev) =>
        prev.map((c) => (c._id === res.data.updated._id ? res.data.updated : c))
      );
      setSelectedReply(null);
      setReplyText("");
      setAlternativeOptions("");
      setQuote("");
    } catch (err) {
      console.error("Error saving reply:", err);
    }
  };

  // Delete reply
  const handleDeleteReply = async (customizationId) => {
    try {
      const updated = await axios.put(
        `http://localhost:8070/api/customization/${customizationId}`,
        {
          data: JSON.stringify({
            response: {},
            status: "Pending",
          }),
        }
      );

      setCustomizations((prev) =>
        prev.map((c) => (c._id === updated.data.updated._id ? updated.data.updated : c))
      );
      if (selectedReply?._id === customizationId) setSelectedReply(null);
    } catch (err) {
      console.error("Error deleting reply:", err);
    }
  };

  return (
     <div className="  border-0 p-4 mb-5">
      <h2 className="mb-4 text-dark fw-bold">Customization Requests</h2>

      <div className="table-responsive" style={{ maxHeight: "700px", overflowY: "auto" }}>
        <table className="table table-hover align-middle" style={{padding: "10px"}}>
        <thead className="table-light">
            <tr>
              <th className="text-light">Name</th>
              <th className="text-light">Phone</th>
              <th className="text-light">Event Type</th>
              <th className="text-light">Date</th>
              <th className="text-light">Start Time</th>
              <th className="text-light">End Time</th>
              <th className="text-light">Urgency</th>
              <th className="text-light">Created At</th>
              <th className="text-light">Status</th>
              <th className="text-light">Actions</th>
            </tr>
          </thead>
          <tbody>
            {customizations.map((c) => (
              <tr key={c._id}>
                <td className="text-info">{c.name}</td>
                <td className="text-success">{c.phone}</td>
                <td className="text-primary">{c.eventType}</td>
                <td className="text-secondary">{new Date(c.date).toLocaleDateString()}</td>
                <td className="text-light">{c.startTime}</td>
                <td className="text-light">{c.endTime}</td>
                <td className="text-danger">{c.urgencyLevel}</td>
                <td className="text-secondary"> {new Date(c.createdAt).toLocaleString()}</td>
                <td className="text-success"><strong>{c.status || "Pending"}</strong></td>
                <td>
                  <button onClick={() => handleReplyClick(c)} className="btn btn-info" style={{margin: "10px", width: "100px"}}>
                    Reply
                  </button>
                  <button onClick={() => setViewReply(c)} className="btn btn-success" style={{margin: "10px", width: "100px"}}>
                    View All
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Reply Editor Modal */}
      {selectedReply && (
        <div className="modal-overlay">
          <div className="modal-box">
            <h3>Reply to: {selectedReply.name}</h3>

            <label>Description:</label>
            <textarea
              value={replyText}
              onChange={(e) => setReplyText(e.target.value)}
            />

            <label>Alternative Options:</label>
            <textarea
              value={alternativeOptions}
              onChange={(e) => setAlternativeOptions(e.target.value)}
            />

            <label>Quote:</label>
            <input
              type="text"
              value={quote}
              onChange={(e) => setQuote(e.target.value)}
            />

            {/* Existing Attachments */}
            {selectedReply.response?.attachments?.length > 0 && (
              <div>
                <label>Existing Attachments:</label>
                <ul>
                  {selectedReply.response.attachments.map((file, idx) => (
                    <li key={idx}>
                      <a
                        href={`http://localhost:8070${file}`}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {file.split("/").pop()}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Upload New Attachments */}
            <label>Attachments:</label>
            <input
              type="file"
              multiple
              onChange={(e) => setAttachments([...e.target.files])}
            />

            {selectedReply.response?.responseTime && (
              <p>
                <strong>Response Time:</strong>{" "}
                {new Date(selectedReply.response.responseTime).toLocaleString()}
              </p>
            )}

            <p>
              <strong>Customer Response:</strong>{" "}
              {selectedReply.response?.customerResponse?.status || "pending"}
            </p>

            <div className="modal-actions">
              <button onClick={() => setSelectedReply(null)} className="btn btn-gray">
                Cancel
              </button>
              <button onClick={handleSaveReply} className="btn btn-green">
                Save
              </button>
              <button
                onClick={() => handleDeleteReply(selectedReply._id)}
                className="btn btn-red"
              >
                Delete Reply
              </button>
            </div>
          </div>
        </div>
      )}

      {/* View All Modal */}
      {viewReply && (
        <div className="modal-overlay">
          <div className="modal-box">
            <h2>Record Details</h2>

            {/* Basic Info */}
            <div className="section">
              <h3 className="sub-topics">Customer Info</h3>
              <div className="container1">
                <div className="sub1">
                  <p><strong>Name:</strong> {viewReply.name}</p>
              <p><strong>Email:</strong> {viewReply.email}</p>
              <p><strong>Phone:</strong> {viewReply.phone}</p>
              <p><strong>Event Type:</strong> {viewReply.eventType}</p>
              <p><strong>Date:</strong> {new Date(viewReply.date).toLocaleDateString()}</p>
              <p><strong>Venue:</strong> {viewReply.venue}</p>
              <p><strong>Budget:</strong> {viewReply.budget}</p>
              <p><strong>Theme:</strong> {viewReply.theme}</p>
                </div>
                <div className="sub2">
                  <p><strong>Description:</strong> {viewReply.description}</p>
              <p><strong>Urgency:</strong> {viewReply.urgencyLevel}</p>
              <p><strong>Status:</strong> {viewReply.status || "Pending"}</p>
                </div>
              </div>
              
              
            </div>

            {/* ================== Floral Customization ================== */}
                  {viewReply.floralCustomization &&
                    (viewReply.floralCustomization.guestTableCount ||
                    viewReply.floralCustomization.colorPalette?.length > 0 ||
                    viewReply.floralCustomization.flowerTypes?.length > 0 ||
                    viewReply.floralCustomization.leafTypes?.length > 0 ||
                    viewReply.floralCustomization.flowerImages?.length > 0 ||
                    viewReply.floralCustomization.floralDesc) && (
                    <div className="mt-4 border-t pt-4">
                      <h3 className="sub-topics"> Floral Customization</h3>
                      <div className="container1">
                        <div className="sub1">
                           {viewReply.floralCustomization.guestTableCount && (
                        <p><strong>Guest Table Count:</strong> {viewReply.floralCustomization.guestTableCount}</p>
                      )}
                      {viewReply.floralCustomization.colorPalette?.length > 0 && (
                        <p><strong>Colors:</strong> {viewReply.floralCustomization.colorPalette.join(", ")}</p>
                      )}
                      {viewReply.floralCustomization.flowerTypes?.length > 0 && (
                        <p><strong>Flowers:</strong> {viewReply.floralCustomization.flowerTypes.join(", ")}</p>
                      )}
                      {viewReply.floralCustomization.leafTypes?.length > 0 && (
                        <p><strong>Leaves:</strong> {viewReply.floralCustomization.leafTypes.join(", ")}</p>
                      )}
                      {viewReply.floralCustomization.floralDesc && (
                        <p><strong>Description:</strong> {viewReply.floralCustomization.floralDesc}</p>
                      )}
                        </div>
                        <div className="sub2">
                          {viewReply.floralCustomization.flowerImages?.length > 0 && (
                        <div>
                          <strong>Flower Images:</strong>
                          <div className="imageContainer">
                            {viewReply.floralCustomization.flowerImages.map((img, idx) => (
                              <img
                                key={idx}
                                src={`http://localhost:8070${img}`}
                                alt="flower"
                                className="image"
                                onClick={() => setSelectedImage(`http://localhost:8070${img}`)} // NEW: open enlarged modal
                              />
                            ))}
                          </div>
                        </div>
                      )}
                        </div>
                      </div>
                     
                      
                    </div>
                  )}

                {/* ================== Men’s Attire ================== */}
              {viewReply.mensAttireCustomization &&
                (
                  viewReply.mensAttireCustomization.grooms?.jacketImages?.length > 0 ||
                  viewReply.mensAttireCustomization.bestMan?.jacketImages?.length > 0 ||
                  viewReply.mensAttireCustomization.pageBoys?.jacketImages?.length > 0 ||
                  viewReply.mensAttireCustomization.grooms?.jacketColor?.length > 0 ||
                  viewReply.mensAttireCustomization.bestMan?.jacketColor?.length > 0 ||
                  viewReply.mensAttireCustomization.pageBoys?.jacketColor?.length > 0 ||
                  viewReply.mensAttireCustomization.grooms?.kaviniyaColor?.length > 0 ||
                  viewReply.mensAttireCustomization.bestMan?.kaviniyaColor?.length > 0 ||
                  viewReply.mensAttireCustomization.pageBoys?.kaviniyaColor?.length > 0 ||
                  viewReply.mensAttireCustomization.grooms?.jewelrySet?.length > 0 ||
                  viewReply.mensAttireCustomization.bestMan?.jewelrySet?.length > 0 ||
                  viewReply.mensAttireCustomization.pageBoys?.jewelrySet?.length > 0
                ) && (
                  <div className="mt-4 border-t pt-4">
                    <h3 className="sub-topics">Men’s Attire</h3>
                    {["grooms", "bestMan", "pageBoys"].map((role) => {
                      const roleData = viewReply.mensAttireCustomization[role];
                      return (
                        roleData && (
                          <div key={role} className="mb-4">
                            <p className="sub-sub-topics">{role}</p>

                            <div className="container1">
                              <div className="sub1">
                                {/* Jacket Colors */}
                            {roleData.jacketColor?.length > 0 && (
                              <p className="mt-1 text-sm">
                                <strong>Jacket Colors:</strong> {roleData.jacketColor.join(", ")}
                              </p>
                            )}

                            {/* Kaviniya Colors */}
                            {roleData.kaviniyaColor?.length > 0 && (
                              <p className="mt-1 text-sm">
                                <strong>Kaviniya Colors:</strong> {roleData.kaviniyaColor.join(", ")}
                              </p>
                            )}

                            {/* Jewelry Set */}
                            {roleData.jewelrySet?.length > 0 && (
                              <p className="mt-1 text-sm">
                                <strong>Jewelry Set:</strong> {roleData.jewelrySet.join(", ")}
                              </p>
                            )}
                              </div>
                              <div className="sub2">
                                {/* Jacket Images */}
                            {roleData.jacketImages?.length > 0 && (
                              <div className="imageContainer">
                                {roleData.jacketImages.map((img, idx) => (
                                  <img
                                    key={idx}
                                    src={`http://localhost:8070${img}`}
                                    alt={`${role}-jacket`}
                                    className="image"
                                     onClick={() => setSelectedImage(`http://localhost:8070${img}`)} // NEW: open enlarged modal
                                  />
                                ))}
                              </div>
                            )}
                              </div>
                            </div>

                          </div>
                        )
                      );
                    })}
                  </div>
                )}


                  {/* ================== Bridal Attire ================== */}
                {viewReply.bridalAttireCustomization &&
                  (
                    viewReply.bridalAttireCustomization.bride?.InspoImages?.length > 0 ||
                    viewReply.bridalAttireCustomization.bridesmaids?.InspoImages?.length > 0 ||
                    viewReply.bridalAttireCustomization.flowerGirls?.InspoImages?.length > 0
                  ) && (
                    <div className="mt-4 border-t pt-4">
                      <h3 className="sub-topics">Bridal Attire</h3>
                      {["bride", "bridesmaids", "flowerGirls"].map((role) => {
                        const roleData = viewReply.bridalAttireCustomization[role];
                        if (!roleData) return null;

                        return (
                          <div key={role} className="mb-4">
                            <p className="sub-sub-topics">{role}:</p>

                            <div className="container1">
                              <div className="sub1">
                                {/* Dress Option */}
                            {roleData.dressOption && (
                              <p className="mt-1 text-sm">
                                <strong>Dress Option:</strong> {roleData.dressOption.replace("_", " ")}
                              </p>
                            )}

                            {/* Makeup with Us */}
                            <p className="mt-1 text-sm">
                              <strong>Makeup With Us:</strong> {roleData.makeupWithUs ? "Yes" : "No"}
                            </p>

                            {/* Bouquet */}
                            {roleData.bouquet && (
                              <div className="mt-1 text-sm">
                                <p className="mt-1 text-sm"><strong>Bouquet:</strong></p>
                                <p>Type: {roleData.bouquet.bouquetType?.join(", ") || "N/A"}</p>
                                <p>Shape: {roleData.bouquet.shape?.join(", ") || "N/A"}</p>
                                <p>Flowers: {roleData.bouquet.flowers?.join(", ") || "N/A"}</p>
                                <p>Colors: {roleData.bouquet.colorPalette?.join(", ") || "N/A"}</p>
                              </div>
                            )}

                            {/* Jewelry Set */}
                            {roleData.jewelrySet?.length > 0 && (
                              <p className="mt-1 text-sm">
                                <strong>Jewelry Set:</strong> {roleData.jewelrySet.map(j => j.type).join(", ")}
                              </p>
                            )}
                              </div>
<div className="sub2">
  {/* Inspo Images */}
  {roleData?.InspoImages?.length > 0 && (
    <div className="imageContainer">
      {roleData.InspoImages.map((img, idx) => (
        <img
          key={idx}
          src={`http://localhost:8070${img}`}
          alt={`${role}-inspo`}
          className="image"
          onClick={() =>
            setSelectedImage(`http://localhost:8070${img}`) // open enlarged modal
          }
        />
      ))}
    </div>
  )}
</div> 
                            </div>
                            
                          
                          </div>
                        );
                      })}
                    </div>
                  )}


                  {/* ================== Photo & Video ================== */}
                  {viewReply.photoVideoCustomization && (
                    <div className="mt-4 border-t pt-4">
                      <h3 className="sub-topics">Photo & Video</h3>

                            
                            
                            
                      {/* Album Details */}
                      {viewReply.photoVideoCustomization.albumDetails && (
                        <div className="mb-2">
                          <p className="sub-sub-topics">Album Details:</p>
                          <div className="container1">
                              <div className="sub1">
                                {viewReply.photoVideoCustomization.albumDetails.pageCount && (
                            <p>Page Count: {viewReply.photoVideoCustomization.albumDetails.pageCount}</p>
                          )}
                          {viewReply.photoVideoCustomization.albumDetails.albumSize && (
                            <p>Album Size: {viewReply.photoVideoCustomization.albumDetails.albumSize}</p>
                          )}
                          {viewReply.photoVideoCustomization.albumDetails.boxType && (
                            <p>Box Type: {viewReply.photoVideoCustomization.albumDetails.boxType}</p>
                          )}
                              </div>
                              <div className="sub2">
                                {viewReply.photoVideoCustomization.albumDetails.pageType && (
                            <p>Page Type: {viewReply.photoVideoCustomization.albumDetails.pageType}</p>
                          )}
                          {viewReply.photoVideoCustomization.albumDetails.coverMaterial && (
                            <p>Cover Material: {viewReply.photoVideoCustomization.albumDetails.coverMaterial}</p>
                          )}
                              </div>
                            </div>
                          
                          
                        </div>
                      )}

                      {/* Photo Shoot */}
                      {viewReply.photoVideoCustomization.photoShoot && (
                        <div className="mb-2">
                          <p className="sub-sub-topics">Photo Shoot:</p>
                          <div className="container1">
                              <div className="sub1">
                                {viewReply.photoVideoCustomization.photoShoot.usePartnerLocations && (
                            <p>Partner Location: {viewReply.photoVideoCustomization.photoShoot.usePartnerLocations}</p>
                          )}
                          {viewReply.photoVideoCustomization.photoShoot.customLocations && (
                            <p>Custom Locations: {viewReply.photoVideoCustomization.photoShoot.customLocations}</p>
                          )}
                          {viewReply.photoVideoCustomization.photoShoot.specialShots && (
                            <p>Special Shots: {viewReply.photoVideoCustomization.photoShoot.specialShots}</p>
                          )}
                              </div>
                              <div className="sub2"></div>
                            </div>
                          
                        </div>
                      )}

                      {/* Video */}
                      {viewReply.photoVideoCustomization.video && (
                        <div className="mb-2">
                          <p className="sub-sub-topics">Video:</p>
                          <div className="container1">
                              <div className="sub1">
                                {viewReply.photoVideoCustomization.video.videoLength && (
                            <p>Video Length: {viewReply.photoVideoCustomization.video.videoLength}</p>
                          )}
                          {viewReply.photoVideoCustomization.video.videoStyle && (
                            <p>Video Style: {viewReply.photoVideoCustomization.video.videoStyle}</p>
                          )}
                          {viewReply.photoVideoCustomization.video.videoAddOns && (
                            <p>Video Add-Ons: {viewReply.photoVideoCustomization.video.videoAddOns}</p>
                          )}
                              </div>
                              <div className="sub2">
                                {viewReply.photoVideoCustomization.video.videoFormat && (
                            <p>Video Format: {viewReply.photoVideoCustomization.video.videoFormat}</p>
                          )}
                          {viewReply.photoVideoCustomization.video.videoBox && (
                            <p>Video Box: {viewReply.photoVideoCustomization.video.videoBox}</p>
                          )}
                          {viewReply.photoVideoCustomization.video.videoResolution && (
                            <p>Video Resolution: {viewReply.photoVideoCustomization.video.videoResolution}</p>
                          )}
                              </div>
                            </div>
                          
                          
                        </div>
                      )}
                    </div>
                  )}

            <div className="modal-actions">
              <button onClick={() => setViewReply(null)} className="btn btn-red">
                Close
              </button>
            </div>


             {/* ================== Enlarged Image Modal (NEW) ================== */}
      {selectedImage && (
        <div className="image-modal-overlay" onClick={() => setSelectedImage(null)}>
          <div className="image-modal-content">
            <img src={selectedImage} alt="Enlarged" />
          </div>
        </div>
      )}

          </div>
        </div>
      )}

    </div>
  );
};

export default ReplyCustomization;
