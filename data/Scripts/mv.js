import { promises as fs } from 'node:fs';
import { basename } from 'node:path';
import 'dotenv/config';

const accessTokenGitCode = process.env.GITCODE_PAT || '_ckixjRwCU7aQT1aK87XL4oZ';
const owner = 'loveagri';
const repo = 'pic';
const branch = 'main';
const contents = 'contents';
const gitlabRaw = 'https://raw.gitcode.com/';
const baseUrl = 'https://api.gitcode.com/api/v5/repos';

function formUrl(arr, delimiter = '/') {
	return arr.map((item) => item.replaceAll(/^\/|\/$/g, '')).join(delimiter);
}

function imgPath(remoteFilePath) {
	return formUrl([gitlabRaw, owner, repo, branch, remoteFilePath]);
}

function requestUrl(remoteFilePath) {
	return `${ baseUrl }/${ owner }/${ repo }/contents/${ remoteFilePath }?access_token=${ accessTokenGitCode }`;
}

function generateUrl(filename) {
	filename = basename(filename);
	const currentDate = new Date();
	const currentYear = String(currentDate.getFullYear()).padStart(4, '0');
	const currentMonth = String(currentDate.getMonth() + 1).padStart(2, '0');
	const currentDay = String(currentDate.getDate()).padStart(2, '0');
	const hours = String(currentDate.getHours()).padStart(2, '0');

	return formUrl(
		[
			`${ currentYear }-${ currentMonth }-${ currentDay }`,
			hours,
			parseInt((Math.random() * 100000).toString()) + '_' + filename,
		],
		'/'
	);
}

async function uploadImageToGitCode(imgPath) {
	// 读取本地图片二进制
	const buf = await fs.readFile(imgPath);
	const fileSize = buf.length;
	const MAX_SIZE = 20 * 1024 * 1024;
	if (fileSize > MAX_SIZE) {
		throw new Error(`文件超限：${ (fileSize / 1024 / 1024).toFixed(2) }MB，最大20MB`);
	}

	const base64Body = buf.toString('base64');
	const remoteFilePath = generateUrl(imgPath);

	const payload = {
		content: base64Body,
		message: `chore: upload image`,
		branch: branch
	};

	const res = await fetch(requestUrl(remoteFilePath), {
		method: 'POST',
		headers: {
			'Content-Type': 'application/json'
		},
		body: JSON.stringify(payload)
	});


	const json = await res.json();
	if (!res.ok) {
		console.error('❌ GitCode API Error', json);
		throw new Error('Upload Failed');
	}

	return remoteFilePath;
}

const args = process.argv;
const userArgs = args.slice(2);

const picArr = [];
for (const picPath of userArgs) {
	let res = await uploadImageToGitCode(picPath);
	picArr.push(formUrl([gitlabRaw, owner, repo, 'raw', branch, res]));
}

console.log('Upload Success:');
for (const url of picArr) {
	console.log(url);
}
