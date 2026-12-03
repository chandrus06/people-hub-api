import TimeTracking from "../models/timeTracking.model.js";

const pad = (n) => (n < 10 ? '0' + n : n);

const formatDate = (date) => {
  if (!date) return null;
  const d = new Date(date);
  const day = pad(d.getDate());
  const month = pad(d.getMonth() + 1);
  const year = d.getFullYear();
  return `${day}-${month}-${year}`;
};

const formatDateTime = (date) => {
  if (!date) return null;
  const d = new Date(date);
  let hours = d.getHours();
  const minutes = pad(d.getMinutes());
  const ampm = hours >= 12 ? 'PM' : 'AM';
  hours = hours % 12;
  hours = hours ? hours : 12;
  const strHours = pad(hours);
  return `${formatDate(d)} ${strHours}:${minutes} ${ampm}`;
};

const calculateHrs = (data) => {
  if (!data?.punchInTime) return "00:00:00";
  if (!data?.punchOutTime) return "00:00:00";

  const inTime = new Date(data.punchInTime);
  const outTime = new Date(data.punchOutTime);
  const totalWorkedMilliseconds = Math.max(0, outTime.getTime() - inTime.getTime());

  if (Number.isNaN(totalWorkedMilliseconds)) return "00:00:00";

  const hours = Math.floor(totalWorkedMilliseconds / (1000 * 60 * 60));
  const minutes = Math.floor(
    (totalWorkedMilliseconds % (1000 * 60 * 60)) / (1000 * 60)
  );
  const seconds = Math.floor(
    (totalWorkedMilliseconds % (1000 * 60)) / 1000
  );

  return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
};

const formatTimeTracking = (record) => ({
  ...record.toObject(),
  totalHours: calculateHrs(record),
  date: formatDate(record.date || record.punchInTime),
  status: calStatus(record),
  punchInTime: formatDateTime(record.punchInTime),
  punchOutTime: formatDateTime(record.punchOutTime)
});

const calStatus = (data) =>{

};

export const punchedIn = async (req, res) => {
  try {
    const { empId } = req.body;

    const existingTimeTracking = await TimeTracking.findOne({
      empId,
      punchOutTime: null
    });

    if (existingTimeTracking) {
      return res.status(400).json({
        message: "You have already punched in"
      });
    }

    const timeTracking = await TimeTracking.create({
      empId,
      punchInTime: Date.now()
    });

    const responseData = formatTimeTracking(timeTracking);

    res.status(201).json({
      message: "Punched in successfully",
      timeTracking: responseData
    });
  } catch (error) {
    res.status(500).json({
      message: "Internal server error",
      error: error.message,
    });
  }
};

export const punchedOut = async (req, res) => {
  try {
    const { empId } = req.body;

    const existingTimeTracking = await TimeTracking.findOne({
      empId,
      punchOutTime: null
    });

    if (!existingTimeTracking) {
      return res.status(400).json({
        message: "You have not punched in"
      });
    }

    existingTimeTracking.punchOutTime = Date.now();
    await existingTimeTracking.save();

    const responseData = formatTimeTracking(existingTimeTracking);

    res.status(200).json({
      message: "Punched out successfully",
      timeTracking: responseData
    });
  } catch (error) {
    res.status(500).json({
      message: "Internal server error",
      error: error.message,
    });
  }
};

export const getAllWorkingHours = async (req, res) => {
  try {
    const { empId } = req.body || {};

    if (!empId) {
      return res.status(400).json({
        message: "empId is required"
      });
    }

    const workingHours = await TimeTracking.find({ empId });
    const responseData = workingHours.map(formatTimeTracking);

    return res.status(200).json({
      message: "Fetched working hours successfully",
      timeTracking: responseData
    });
  } catch (error) {
    console.log("Error:", error.message);

    return res.status(500).json({
      message: "Internal server error",
      error: error.message
    });
  }
};

