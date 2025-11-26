import PDFDocument from "pdfkit";
import AWS from "aws-sdk";
import stream from "stream";
import dotenv from "dotenv";

dotenv.config();

const s3 = new AWS.S3({ region: process.env.AWS_REGION });
const bucket = process.env.S3_REPORT_BUCKET;
if (!bucket) {
  throw new Error("S3_REPORT_BUCKET env var is required");
}

export const generateReportPDF = async (profileId: string, summary: string) => {
  const doc = new PDFDocument();
  const buffers: Buffer[] = [];
  doc.text(`Edu-Tech AI Report for ${profileId}`, { align: "center" });
  doc.moveDown();
  doc.fontSize(12).text(summary, { align: "left" });
  doc.end();

  const passThrough = new stream.PassThrough();
  doc.pipe(passThrough);
  return new Promise<string>((resolve, reject) => {
    passThrough.on("data", (chunk) => buffers.push(chunk));
    passThrough.on("end", async () => {
      const fileBuffer = Buffer.concat(buffers);
      try {
        await s3.upload({
          Bucket: bucket,
          Key: `reports/${profileId}-${Date.now()}.pdf`,
          Body: fileBuffer,
          ContentType: "application/pdf"
        }).promise();
        resolve("uploaded");
      } catch (error) {
        reject(error);
      }
    });
    passThrough.on("error", reject);
  });
};
