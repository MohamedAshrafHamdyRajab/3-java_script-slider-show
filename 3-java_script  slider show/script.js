var array = ["file:///C:/Users/MOHAMED%20ASHRAF/Desktop/web_develop/web_develop%20projects/3-java_script%20%20slider%20show/images/1-conan.jpg",
             "file:///C:/Users/MOHAMED%20ASHRAF/Desktop/web_develop/web_develop%20projects/3-java_script%20%20slider%20show/images/2-conan.jpg", 
             "file:///C:/Users/MOHAMED%20ASHRAF/Desktop/web_develop/web_develop%20projects/3-java_script%20%20slider%20show/images/3-conan.jpg",
             "file:///C:/Users/MOHAMED%20ASHRAF/Desktop/web_develop/web_develop%20projects/3-java_script%20%20slider%20show/images/4-conan.jpg",
             "file:///C:/Users/MOHAMED%20ASHRAF/Desktop/web_develop/web_develop%20projects/3-java_script%20%20slider%20show/images/5-conan.jpg",
             "file:///C:/Users/MOHAMED%20ASHRAF/Desktop/web_develop/web_develop%20projects/3-java_script%20%20slider%20show/images/6-conan.jpg",
             "file:///C:/Users/MOHAMED%20ASHRAF/Desktop/web_develop/web_develop%20projects/3-java_script%20%20slider%20show/images/7-conan.jpg",
             "file:///C:/Users/MOHAMED%20ASHRAF/Desktop/web_develop/web_develop%20projects/3-java_script%20%20slider%20show/images/8-conan.jpg",
             "file:///C:/Users/MOHAMED%20ASHRAF/Desktop/web_develop/web_develop%20projects/3-java_script%20%20slider%20show/images/9-conan.jpg"];           
var img = document.getElementById('img');
var next = document.getElementById('next');
var prev = document.getElementById('prev');
next.onclick = function()
{
	for(var i=0 ; i<9 ; i++)
	{	
		if(img.src == array[8])
		{
			break;		
		}
		else if(img.src == array[7])
		{
			next.style.opacity = '0.5';
			img.src = array[8];
			break;
		}
		else if(img.src == array[i])
		{	
			prev.style.opacity = '1';
			img.src = array[i+1];
			next.style.opacity = '1';
			break;
		}
	}
}
prev.onclick = function()
{
	for(var i=9 ; i>0 ; i--)
	{	
		if(img.src == array[0])
		{
			prev.style.opacity = '0.5';
			break;		
		}
		else if(img.src == array[1])
		{
			prev.style.opacity = '0.5';
			img.src = array[0];
			break;
		}
		else if(img.src == array[i])
		{	
			next.style.opacity = '1';
			prev.style.opacity = '1';
			img.src = array[i-1];
			break;
		}
	}
}